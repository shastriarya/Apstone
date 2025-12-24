import { Injectable } from '@nestjs/common';
import { UserService } from 'user/user.service';

@Injectable()
export class AppService {
  constructor(public readonly userService: UserService) {
    this.userService = userService;
    userService.registerUser();
  }
}
