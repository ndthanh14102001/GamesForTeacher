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
  Project,
  Slide,
} from '../models';
import {ProjectRepository} from '../repositories';

export class ProjectSlideController {
  constructor(
    @repository(ProjectRepository) protected projectRepository: ProjectRepository,
  ) { }

  @get('/projects/{id}/slides', {
    responses: {
      '200': {
        description: 'Array of Project has many Slide',
        content: {
          'application/json': {
            schema: {type: 'array', items: getModelSchemaRef(Slide)},
          },
        },
      },
    },
  })
  async find(
    @param.path.string('id') id: string,
    @param.query.object('filter') filter?: Filter<Slide>,
  ): Promise<Slide[]> {
    return this.projectRepository.slides(id).find(filter);
  }

  @post('/projects/{id}/slides', {
    responses: {
      '200': {
        description: 'Project model instance',
        content: {'application/json': {schema: getModelSchemaRef(Slide)}},
      },
    },
  })
  async create(
    @param.path.string('id') id: typeof Project.prototype.id,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Slide, {
            title: 'NewSlideInProject',
            exclude: ['id'],
            optional: ['project_id']
          }),
        },
      },
    }) slide: Omit<Slide, 'id'>,
  ): Promise<Slide> {
    return this.projectRepository.slides(id).create(slide);
  }

  @patch('/projects/{id}/slides', {
    responses: {
      '200': {
        description: 'Project.Slide PATCH success count',
        content: {'application/json': {schema: CountSchema}},
      },
    },
  })
  async patch(
    @param.path.string('id') id: string,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Slide, {partial: true}),
        },
      },
    })
    slide: Partial<Slide>,
    @param.query.object('where', getWhereSchemaFor(Slide)) where?: Where<Slide>,
  ): Promise<Count> {
    return this.projectRepository.slides(id).patch(slide, where);
  }

  @del('/projects/{id}/slides', {
    responses: {
      '200': {
        description: 'Project.Slide DELETE success count',
        content: {'application/json': {schema: CountSchema}},
      },
    },
  })
  async delete(
    @param.path.string('id') id: string,
    @param.query.object('where', getWhereSchemaFor(Slide)) where?: Where<Slide>,
  ): Promise<Count> {
    return this.projectRepository.slides(id).delete(where);
  }
}
