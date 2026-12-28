export default interface NewsletterSubscription {
  _id?: string;
  isAUser: boolean;
  email: string;
  createdAt?: Date;
  updatedAt?: Date;
  isActive: boolean;
}
