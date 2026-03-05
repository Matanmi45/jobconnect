import { createClient } from "redis";
import {envConfig} from "#/utils/config/envConfig.ts";


export const redisClient = createClient({
    url: envConfig.redis_url,
});

redisClient.on("error", (err) => {
    console.error("Redis Error:", err);
});

export const connectRedis = async () => {
    await redisClient.connect();
    console.log("Redis Connected");
};