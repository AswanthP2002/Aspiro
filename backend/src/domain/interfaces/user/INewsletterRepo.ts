import NewsletterSubscription from '../../entities/user/newsLetterSubscription';
import IBaseRepo from '../IBaseRepo';

export default interface INewsletterRepository extends IBaseRepo<NewsletterSubscription> {
  findByEmail(email: string): Promise<NewsletterSubscription | null>;
}
