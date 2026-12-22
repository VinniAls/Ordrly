"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.getHttpAdapter().get('/test', (req, res) => {
        res.json({
            status: 'ok',
            message: 'Rota de teste funcionando',
        });
    });
    await app.listen(3000);
    console.log('Ordrly API running on http://localhost:3000');
}
bootstrap();
//# sourceMappingURL=main.js.map