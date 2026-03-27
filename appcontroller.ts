import { Body, Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
    constructor(private readonly appService: AppService) {}

    @Get()
    getHello(): string {
    return this.appService.getHello();
    }
}

@Post('echo')
echo(@Body() body: object): any {
    return {
    status: 'received',
    data: body,
    length: body ? JSON.stringify(body).length : 0,
    };
}