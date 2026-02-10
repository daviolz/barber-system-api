import { Body, Controller, Get, Post } from '@nestjs/common';
import { ClientsService } from './clients.service';
import { CreateClientDto } from './dto/create-client.dto'; 
@Controller('clients')
export class ClientsController {
  constructor(private readonly ClientsService: ClientsService) { }

  @Post('register')
  async register(@Body() createClientDto:CreateClientDto) {
  return await this.ClientsService.registerClient(createClientDto)
  }
}

