import dotenv from "dotenv";

dotenv.config();

const requiredEnvs = ['REFRESH_TOKEN_SECRET', 'ACCESS_TOKEN_SECRET', 'MONGO_URI', 'PORT'] as const;

requiredEnvs.forEach(( eachEnv ) => {
    if(!process.env[eachEnv]){
        console.log(`Error: ${eachEnv} is missing in environment variables`);
        process.exit(1);
    }
});

export const config = {
    PORT: Number(process.env.PORT) || 5000,
    REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET!,
    ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET!,
    MONGO_URI: process.env.MONGO_URI!
}