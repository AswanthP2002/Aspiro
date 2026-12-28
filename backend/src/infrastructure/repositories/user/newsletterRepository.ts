import NewsletterSubscription from '../../../domain/entities/user/newsLetterSubscription';
import INewsletterRepository from '../../../domain/interfaces/user/INewsletterRepo';
import { NewsletterSubscriptionDAO } from '../../database/DAOs/user/newsletterSubscription.dao';
import BaseRepository from '../baseRepository';

export default class NewsletterRepository
  extends BaseRepository<NewsletterSubscription>
  implements INewsletterRepository
{
  constructor() {
    super(NewsletterSubscriptionDAO);
  }

  async findByEmail(email: string): Promise<NewsletterSubscription | null> {
    const result = await NewsletterSubscriptionDAO.findOne({ email: email });
    return result;
  }
}
