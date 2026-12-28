import { Schema } from 'mongoose';
import NewsletterSubscription from '../../../../domain/entities/user/newsLetterSubscription';

export const NewsletterSubscriptionSchema = new Schema<NewsletterSubscription>({
  email: { type: String },
  isActive: { type: Boolean, default: true },
  isAUser: { type: Boolean, default: false },
});
