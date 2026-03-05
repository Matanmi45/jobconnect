import nodemailer from 'nodemailer';


export const transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: true,
        pool: true, // Enable connection pooling
        maxConnections: 5, // Maximum number of simultaneous connections (default: 5)
        maxMessages: 100, // Messages per connection before reconnecting (default: 100)
        //maxRequeues: 2,
        auth: {
            user: 'michel.padberg@ethereal.email',
            pass: 'cF631h9TehRf4CUwvU'
        }
    });


// Graceful shutdown example
// process.on("SIGTERM", () => {
//     transporter.close();
//     process.exit(0);
// });

// const { getNextMessage } = require("./messageQueue");
//
// transporter.on("idle", async () => {
//     // Keep sending while the transporter can accept more messages
//     while (transporter.isIdle()) {
//         const message = await getNextMessage();
//         if (!message) return; // External queue is empty
//
//         try {
//             await transporter.sendMail(message);
//         } catch (err) {
//             console.error("Failed to send:", err);
//         }
//     }
// });
