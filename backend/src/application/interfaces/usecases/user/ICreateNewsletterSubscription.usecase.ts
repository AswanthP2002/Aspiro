export default interface ICreateNewsletterSubscriptionUsecase {
  execute(email: string): Promise<string | null>;
}
