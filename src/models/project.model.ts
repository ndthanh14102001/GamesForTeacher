import {Entity, model, property, hasMany} from '@loopback/repository';
import {Slide} from './slide.model';

@model()
export class Project extends Entity {
  @property({
    type: 'string',
    id: true,
    generated: true,
  })
  id?: string;

  @property({
    type: 'string',
  })
  name?: string;

  @property({
    type: 'date',
  })
  created_at?: string;

  @hasMany(() => Slide, {keyTo: 'project_id'})
  slides?: Slide[];

  constructor(data?: Partial<Project>) {
    super(data);
  }
}

export interface ProjectRelations {
  // describe navigational properties here
}

export type ProjectWithRelations = Project & ProjectRelations;
