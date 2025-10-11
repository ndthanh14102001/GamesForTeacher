import {Model, model, property, hasMany, Entity} from '@loopback/repository';
import {Answer} from './answer.model';

@model()
export class Question extends Entity {
  @property({
    type: 'string',
    id: true,
    generated: true,
  })
  id?: string;

  @property({
    type: 'string',
  })
  content?: string;

  @property({
    type: 'date',
    generated: true,
    defaultFn: 'now',
  })
  created_at: string;

  @property({
    type: 'string',
  })
  slide_id?: string;

  @hasMany(() => Answer)
  answers: Answer[];

  constructor(data?: Partial<Question>) {
    super(data);
  }
}

export interface QuestionRelations {
  // describe navigational properties here
}

export type QuestionWithRelations = Question & QuestionRelations;
