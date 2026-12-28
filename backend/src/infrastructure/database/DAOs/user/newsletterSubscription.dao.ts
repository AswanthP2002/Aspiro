import { model } from 'mongoose';
import NewsletterSubscription from '../../../../domain/entities/user/newsLetterSubscription';
import { NewsletterSubscriptionSchema } from '../../Schemas/user/newsletterSubscription.schema';

export const NewsletterSubscriptionDAO = model<NewsletterSubscription>(
  'newslettersubscriptions',
  NewsletterSubscriptionSchema
);
