import {inject, Getter} from '@loopback/core';
import {DefaultCrudRepository, repository, HasManyRepositoryFactory} from '@loopback/repository';
import {SqliteDataSource} from '../datasources';
import {Slide, SlideRelations, Question} from '../models';
import {QuestionRepository} from './question.repository';

export class SlideRepository extends DefaultCrudRepository<
  Slide,
  typeof Slide.prototype.id,
  SlideRelations
> {

  public readonly questions: HasManyRepositoryFactory<Question, typeof Slide.prototype.id>;

  constructor(
    @inject('datasources.sqlite') dataSource: SqliteDataSource, @repository.getter('QuestionRepository') protected questionRepositoryGetter: Getter<QuestionRepository>,
  ) {
    super(Slide, dataSource);
    this.questions = this.createHasManyRepositoryFactoryFor('questions', questionRepositoryGetter,);
    this.registerInclusionResolver('questions', this.questions.inclusionResolver);
  }
}
