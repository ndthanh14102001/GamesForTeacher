import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import { User } from '../models/user.model';   
import { SqliteDataSource } from '../datasources/sqlite.datasource';
export class UserRepository extends DefaultCrudRepository<
  User,
  typeof User.prototype.id
> {
  constructor(
    @inject('datasources.sqlite') dataSource: SqliteDataSource,
  ) {
    super(User, dataSource);
  }
}
