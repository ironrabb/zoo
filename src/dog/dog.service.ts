import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
  public getHello(): string {
    return 'Hello from Dog!';
  }

  public introduce(): string {
    return 'Woof! I am a dog.';
  }

  public modifyDetail(): string {
    return 'Dog details modified!';
  }
}
