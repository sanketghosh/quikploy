I am building a static site hosting platform locally on my machine from scratch, in a pnpm workspaces monorepo using open source tools. My app has a client written in react Ts, auth with better auth, a build server which basically spins a docker container containing linux ubuntu then installs node, curl etc inside it and installs the repository url I'm giving, then builds and uploads it to rustfs file storage. And many more to follow but till this, I don't wanna use any service such as AWS and run the whole thing locally. How will my servers talk to each other, spin the container automatically etc

As you know I am building a static site deployment platform. Using only open source tools but I am following someone's code who is using AWS services and little different architecture, I will give you his code you will tell me how can i implement all this in my way,

Here is folder structure:

api-server

build-server

frontend-nextjs

s3-reverse proxy

1. api server

const express = require('express')  
const { generateSlug } = require('random-word-slugs')  
const { ECSClient, RunTaskCommand } = require('@aws-sdk/client-ecs')  
const { Server } = require('socket.io')  
const cors = require('cors')  
const { z } = require('zod')  
const { PrismaClient } = require('@prisma/client')  
const { createClient } = require('@clickhouse/client')  
const { Kafka } = require('kafkajs')  
const { v4: uuidv4 } = require('uuid')  
const fs = require('fs')  
const path = require('path')

const app = express()  
const PORT = 9000

const prisma = new PrismaClient({})

const io = new Server({ cors: '\*' })

const kafka = new Kafka({  
 clientId: `api-server`,  
 brokers: [''],  
 ssl: {  
 ca: [fs.readFileSync(path.join(__dirname, 'kafka.pem'), 'utf-8')]  
 },  
 sasl: {  
 username: '',  
 password: '',  
 mechanism: 'plain'  
 }

})

const client = createClient({  
 host: '',  
 database: '',  
 username: '',  
 password: ''  
})

const consumer = kafka.consumer({ groupId: 'api-server-logs-consumer' })

io.on('connection', socket => {  
 socket.on('subscribe', channel => {  
 socket.join(channel)  
 socket.emit('message', JSON.stringify({ log: `Subscribed to ${channel}` }))  
 })  
})

io.listen(9002, () => console.log('Socket Server 9002'))

const ecsClient = new ECSClient({  
 region: 'ap-south-1',  
 credentials: {  
 accessKeyId: '',  
 secretAccessKey: ''  
 }  
})

const config = {  
 CLUSTER: '',  
 TASK: ''  
}

app.use(express.json())  
app.use(cors())

app.post('/project', async (req, res) => {  
 const schema = z.object({  
 name: z.string(),  
 gitURL: z.string()  
 })  
 const safeParseResult = schema.safeParse(req.body)

    if (safeParseResult.error) return res.status(400).json({ error: safeParseResult.error })

    const { name, gitURL } = safeParseResult.data

    const project = await prisma.project.create({
        data: {
            name,
            gitURL,
            subDomain: generateSlug()
        }
    })

    return res.json({ status: 'success', data: { project } })

})

app.post('/deploy', async (req, res) => {  
 const { projectId } = req.body

    const project = await prisma.project.findUnique({ where: { id: projectId } })

    if (!project) return res.status(404).json({ error: 'Project not found' })

    // Check if there is no running deployement
    const deployment = await prisma.deployement.create({
        data: {
            project: { connect: { id: projectId } },
            status: 'QUEUED',
        }
    })

    // Spin the container
    const command = new RunTaskCommand({
        cluster: config.CLUSTER,
        taskDefinition: config.TASK,
        launchType: 'FARGATE',
        count: 1,
        networkConfiguration: {
            awsvpcConfiguration: {
                assignPublicIp: 'ENABLED',
                subnets: ['subnet-0c364045c881f1aad', 'subnet-0b70fd02fcb7a6d19', 'subnet-0c1ddfb525fdc0198'],
                securityGroups: ['sg-0f68ac449a85ac7f6']
            }
        },
        overrides: {
            containerOverrides: [
                {
                    name: 'build-server-img',
                    environment: [
                        { name: 'GIT_REPOSITORY__URL', value: project.gitURL },
                        { name: 'PROJECT_ID', value: projectId },
                        { name: 'DEPLOYEMENT_ID', value: deployment.id },
                    ]
                }
            ]
        }
    })

    await ecsClient.send(command);

    return res.json({ status: 'queued', data: { deploymentId: deployment.id } })

})

app.get('/logs/:id', async (req, res) => {  
 const id = req.params.id;  
 const logs = await client.query({  
 query: `SELECT event_id, deployment_id, log, timestamp from log_events where deployment_id = {deployment_id:String}`,  
 query_params: {  
 deployment_id: id  
 },  
 format: 'JSONEachRow'  
 })

    const rawLogs = await logs.json()

    return res.json({ logs: rawLogs })

})

async function initkafkaConsumer() {  
 await consumer.connect();  
 await consumer.subscribe({ topics: ['container-logs'], fromBeginning: true })

    await consumer.run({

        eachBatch: async function ({ batch, heartbeat, commitOffsetsIfNecessary, resolveOffset }) {

            const messages = batch.messages;
            console.log(`Recv. ${messages.length} messages..`)
            for (const message of messages) {
                if (!message.value) continue;
                const stringMessage = message.value.toString()
                const { PROJECT_ID, DEPLOYEMENT_ID, log } = JSON.parse(stringMessage)
                console.log({ log, DEPLOYEMENT_ID })
                try {
                    const { query_id } = await client.insert({
                        table: 'log_events',
                        values: [{ event_id: uuidv4(), deployment_id: DEPLOYEMENT_ID, log }],
                        format: 'JSONEachRow'
                    })
                    console.log(query_id)
                    resolveOffset(message.offset)
                    await commitOffsetsIfNecessary(message.offset)
                    await heartbeat()
                } catch (err) {
                    console.log(err)
                }

            }
        }
    })

}

initkafkaConsumer()

app.listen(PORT, () => console.log(`API Server Running..${PORT}`))

Build server

// index.js

const { exec } = require('child_process')  
const path = require('path')  
const fs = require('fs')  
const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3')  
const mime = require('mime-types')  
const { Kafka } = require('kafkajs')

const s3Client = new S3Client({  
 region: 'ap-south-1',  
 credentials: {  
 accessKeyId: '',  
 secretAccessKey: ''  
 }  
})

const PROJECT_ID = process.env.PROJECT_ID  
const DEPLOYEMENT_ID = process.env.DEPLOYEMENT_ID

const kafka = new Kafka({  
 clientId: `docker-build-server-${DEPLOYEMENT_ID}`,  
 brokers: [''],  
 ssl: {  
 ca: [fs.readFileSync(path.join(__dirname, 'kafka.pem'), 'utf-8')]  
 },  
 sasl: {  
 username: '',  
 password: '',  
 mechanism: 'plain'  
 }

})

const producer = kafka.producer()

async function publishLog(log) {  
 await producer.send({ topic: `container-logs`, messages: [{ key: 'log', value: JSON.stringify({ PROJECT_ID, DEPLOYEMENT_ID, log }) }] })  
}

async function init() {

    await producer.connect()

    console.log('Executing script.js')
    await publishLog('Build Started...')
    const outDirPath = path.join(__dirname, 'output')

    const p = exec(`cd ${outDirPath} && npm install && npm run build`)

    p.stdout.on('data', function (data) {
        console.log(data.toString())
        publishLog(data.toString())
    })

    p.stdout.on('error', async function (data) {
        console.log('Error', data.toString())
        await publishLog(`error: ${data.toString()}`)
    })

    p.on('close', async function () {
        console.log('Build Complete')
        await publishLog(`Build Complete`)
        const distFolderPath = path.join(__dirname, 'output', 'dist')
        const distFolderContents = fs.readdirSync(distFolderPath, { recursive: true })

        await publishLog(`Starting to upload`)
        for (const file of distFolderContents) {
            const filePath = path.join(distFolderPath, file)
            if (fs.lstatSync(filePath).isDirectory()) continue;

            console.log('uploading', filePath)
            await publishLog(`uploading ${file}`)

            const command = new PutObjectCommand({
                Bucket: 'vercel-clone-outputs-1',
                Key: `__outputs/${PROJECT_ID}/${file}`,
                Body: fs.createReadStream(filePath),
                ContentType: mime.lookup(filePath)
            })

            await s3Client.send(command)
            publishLog(`uploaded ${file}`)
            console.log('uploaded', filePath)
        }
        await publishLog(`Done`)
        console.log('Done...')
        process.exit(0)
    })

}

init()

```
// main.sh

# !/bin/bash

export GIT_REPOSITORY**URL="$GIT_REPOSITORY**URL"

git clone "$GIT_REPOSITORY\_\_URL" /home/app/output

exec node script.js

// Dockerfile
FROM ubuntu:focal

RUN apt-get update
RUN apt-get install -y curl
RUN curl -sL https://deb.nodesource.com/setup_20.x | bash -
RUN apt-get upgrade -y
RUN apt-get install -y nodejs

RUN apt-get install git -y

WORKDIR /home/app

COPY main.sh main.sh
COPY script.js script.js
COPY package\*.json .
COPY kafka.pem kafka.pem

RUN npm install

RUN chmod +x main.sh
RUN chmod +x script.js

ENTRYPOINT [ "/home/app/main.sh" ]
```

Do not do the proxy server now. Also I have little different architecture like using a pnpm monorepo with auth service, but i too have these two services, you already know the tech stack I am using, you will have to implement my way.

Just wanna make something clear I don't wanna dockerize api server image or others just the build server image as you said its important, so just dockerize the part only needed and also do not use clickhouse for now and you can suggest something which replaces clickhouse, do not use any service if not needed or overkill, you can use something else instead of kafka if you want.

Could you rewrite the whole stuff along with running open source tools using docker ? If creating image isn't necessary don't do. Use TS. Build the whole thing in prod grade way, write Dockerfile for build and everything needed in api server.
