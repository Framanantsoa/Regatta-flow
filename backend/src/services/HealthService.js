import os from 'node:os';
import { QueryTypes } from 'sequelize';
import db from '../../config/database.js';

export class HealthService 
{
    async getHealth() {
        const start = performance.now();

        const [row] = await db.query('SELECT VERSION() AS version', {
         type: QueryTypes.SELECT,
        });

        const dbLatencyMs = Number((performance.now() - start).toFixed(2));

        return {
            uptimeSeconds: Math.floor(process.uptime()),
            timestamp: new Date().toISOString(),
            nodeVersion: process.version,
            platform: `${os.platform()} (${os.arch()})`,
            memory: {
                rssMb: Number((process.memoryUsage().rss / 1024 / 1024).toFixed(2)),
                heapUsedMb: Number((process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2)),
            },
            database: {
                status: 'up',
                version: row?.version ?? null,
                latencyMs: dbLatencyMs,
            },
        };
    }
}
