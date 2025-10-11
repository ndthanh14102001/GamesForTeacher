import {Entity, Model, model, property} from '@loopback/repository';

@model()
export class Answer extends Entity  {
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
    type: 'boolean',
    default: false,
  })
  is_correct?: boolean;

  @property({
    type: 'date',
    generated: true,
    defaultFn: 'now',
  })
  created_at: string;

  @property({
    type: 'string',
  })
  question_id?: string;

  constructor(data?: Partial<Answer>) {
    super(data);
  }
}

export interface AnswerRelations {
  // describe navigational properties here
}

export type AnswerWithRelations = Answer & AnswerRelations;
