import {repository} from '@loopback/repository';
import {post, get, param, requestBody} from '@loopback/rest';
import { User  } from '../models/user.model'; 
import {UserRepository} from '../repositories/user.repository';

export class UserController {
  constructor(
    @repository(UserRepository)
    public userRepository: UserRepository,
  ) {}

  @post('/users')
  async createUser(@requestBody() body: Omit<User, 'id'>) {
    return this.userRepository.create(body);
  }

  @get('/users')
  async getUsers() {
    return this.userRepository.find();
  }

  @get('/users/{id}')
  async getUserById(@param.path.number('id') id: number) {
    return this.userRepository.findById(id);
  }
}
