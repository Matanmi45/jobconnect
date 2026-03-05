import app from "#/app.ts";
import connectDB from "#/utils/config/dbConfig.ts";
import {envConfig} from "#/utils/config/envConfig.ts";


const port = envConfig.port || 3000;

connectDB()
    .then(() => {
        app.listen(port, () => {
            console.log(`Example app listening on port http://localhost:${port}`);
        });
    })
    .catch((err) => {
        console.error("MongoDB connection error", err);
        process.exit(1);
    });
