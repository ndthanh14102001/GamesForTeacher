import {
  Count,
  CountSchema,
  Filter,
  repository,
  Where,
} from '@loopback/repository';
import {
  del,
  get,
  getModelSchemaRef,
  getWhereSchemaFor,
  param,
  patch,
  post,
  requestBody,
} from '@loopback/rest';
import {
  Slide,
  Question,
} from '../models';
import {SlideRepository} from '../repositories';

export class SlideQuestionController {
  constructor(
    @repository(SlideRepository) protected slideRepository: SlideRepository,
  ) { }

  @get('/slides/{id}/questions', {
    responses: {
      '200': {
        description: 'Array of Slide has many Question',
        content: {
          'application/json': {
            schema: {type: 'array', items: getModelSchemaRef(Question)},
          },
        },
      },
    },
  })
  async find(
    @param.path.string('id') id: string,
    @param.query.object('filter') filter?: Filter<Question>,
  ): Promise<Question[]> {
    return this.slideRepository.questions(id).find(filter);
  }

  @post('/slides/{id}/questions', {
    responses: {
      '200': {
        description: 'Slide model instance',
        content: {'application/json': {schema: getModelSchemaRef(Question)}},
      },
    },
  })
  async create(
    @param.path.string('id') id: typeof Slide.prototype.id,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Question, {
            title: 'NewQuestionInSlide',
            exclude: ['id'],
            optional: ['slide_id']
          }),
        },
      },
    }) question: Omit<Question, 'id'>,
  ): Promise<Question> {
    return this.slideRepository.questions(id).create(question);
  }

  @patch('/slides/{id}/questions', {
    responses: {
      '200': {
        description: 'Slide.Question PATCH success count',
        content: {'application/json': {schema: CountSchema}},
      },
    },
  })
  async patch(
    @param.path.string('id') id: string,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Question, {partial: true}),
        },
      },
    })
    question: Partial<Question>,
    @param.query.object('where', getWhereSchemaFor(Question)) where?: Where<Question>,
  ): Promise<Count> {
    return this.slideRepository.questions(id).patch(question, where);
  }

  @del('/slides/{id}/questions', {
    responses: {
      '200': {
        description: 'Slide.Question DELETE success count',
        content: {'application/json': {schema: CountSchema}},
      },
    },
  })
  async delete(
    @param.path.string('id') id: string,
    @param.query.object('where', getWhereSchemaFor(Question)) where?: Where<Question>,
  ): Promise<Count> {
    return this.slideRepository.questions(id).delete(where);
  }
}
