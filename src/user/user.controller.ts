import { Controller } from '@nestjs/common';
import { userInfo } from 'os';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
    @Get("user/:email")
  getUser() {   
    email = UserService
    
  }
}
