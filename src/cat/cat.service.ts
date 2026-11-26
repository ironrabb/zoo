import { Injectable } from '@nestjs/common';

@Injectable()
export class CatService {
  public getHello(): string {
    return 'Hello from Cat!';
  }

  public introduce(): string {
    return 'Meow! I am a cat.';
  }
}
