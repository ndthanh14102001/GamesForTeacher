import {inject, Getter} from '@loopback/core';
import {DefaultCrudRepository, repository, HasManyRepositoryFactory} from '@loopback/repository';
import {SqliteDataSource} from '../datasources';
import {Project, ProjectRelations, Slide} from '../models';
import {SlideRepository} from './slide.repository';

export class ProjectRepository extends DefaultCrudRepository<
  Project,
  typeof Project.prototype.id,
  ProjectRelations
> {

  public readonly slides: HasManyRepositoryFactory<Slide, typeof Project.prototype.id>;

  constructor(
    @inject('datasources.sqlite') dataSource: SqliteDataSource, @repository.getter('SlideRepository') protected slideRepositoryGetter: Getter<SlideRepository>,
  ) {
    super(Project, dataSource);
    this.slides = this.createHasManyRepositoryFactoryFor('slides', slideRepositoryGetter,);
    this.registerInclusionResolver('slides', this.slides.inclusionResolver);
  }
}
