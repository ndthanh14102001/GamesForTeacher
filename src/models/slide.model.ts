import {Model, model, property, hasMany, Entity} from '@loopback/repository';
import {Question} from './question.model';

@model({settings: {strict: false}})
export class Slide extends Entity {
  @property({
    type: 'string',
    id: true,
    generated: true,
  })
  id?: string;

  @property({
    type: 'string',
  })
  title?: string;

  @property({
    type: 'number',
    required: true,
  })
  position: number;

  @property({
    type: 'date', 
    generated: true,
    defaultFn: 'now',
  })
  createdAt: string;

  @hasMany(() => Question, {keyTo: 'slideId'})
  questions?: Question[];
  // Define well-known properties here

  // Indexer property to allow additional data
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [prop: string]: any;

  constructor(data?: Partial<Slide>) {
    super(data);
  }
}

export interface SlideRelations {
  // describe navigational properties here
}

export type SlideWithRelations = Slide & SlideRelations;
