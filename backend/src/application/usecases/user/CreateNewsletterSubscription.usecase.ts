import { inject, injectable } from 'tsyringe';
import ICreateNewsletterSubscriptionUsecase from '../../interfaces/usecases/user/ICreateNewsletterSubscription.usecase';
import IUserRepository from '../../../domain/interfaces/IUserRepo';
import INewsletterRepository from '../../../domain/interfaces/user/INewsletterRepo';
import { ResourceAlreadyExistError } from '../../../domain/errors/AppError';
import IEmailService from '../../interfaces/services/IEmailService';

@injectable()
export default class CreateNewsletterSubscriptionUsecase implements ICreateNewsletterSubscriptionUsecase {
  constructor(
    @inject('IUserRepository') private _userRepo: IUserRepository,
    @inject('INewsletterSubscriptionRepository') private _newsletterRepo: INewsletterRepository,
    @inject('IEmailService') private _emailService: IEmailService
  ) {}

  async execute(email: string): Promise<string | null> {
    const isAlreadySubscribed = await this._newsletterRepo.findByEmail(email);
    if (isAlreadySubscribed) throw new ResourceAlreadyExistError('Subscription');

    const isUser = await this._userRepo.findByEmail(email);

    const newSubscription = await this._newsletterRepo.create({
      email: email,
      isActive: true,
      isAUser: isUser ? true : false,
    });

    if (newSubscription) {
      const content = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Newsletter Subscription Confirmed</title>
    </head>

    <body style="margin:0; padding:0; background-color:#f4f6fb; font-family:Arial, Helvetica, sans-serif;">

      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f6fb; padding:40px 15px;">
        <tr>
          <td align="center">

            <table width="100%" cellpadding="0" cellspacing="0" border="0"
              style="max-width:560px; background-color:#ffffff; border-radius:12px; overflow:hidden;">

              <!-- Header -->
              <tr>
                <td align="center" style="background-color:#2563eb; padding:30px 20px;">
                  <h1 style="margin:0; color:#ffffff; font-size:28px; letter-spacing:1px;">
                    Aspiro
                  </h1>
                  <p style="margin:8px 0 0; color:#dbeafe; font-size:13px;">
                    Opportunities. Growth. Success.
                  </p>
                </td>
              </tr>

              <!-- Main Content -->
              <tr>
                <td style="padding:40px 35px 25px;">

                  <div style="text-align:center; margin-bottom:25px;">
                    <div style="display:inline-block; background-color:#dcfce7; color:#16a34a; border-radius:50%; width:55px; height:55px; line-height:55px; font-size:28px;">
                      &#10003;
                    </div>
                  </div>

                  <h2 style="margin:0 0 15px; color:#1e293b; font-size:24px; text-align:center;">
                    You're subscribed!
                  </h2>

                  <p style="color:#475569; font-size:15px; line-height:1.7; text-align:center; margin:0 0 20px;">
                    Thank you for subscribing to the Aspiro newsletter. We're excited to have you as part of our community!
                  </p>

                  <p style="color:#475569; font-size:14px; line-height:1.7; margin:0 0 20px;">
                    From now on, you'll receive updates about:
                  </p>

                  <ul style="color:#475569; font-size:14px; line-height:2; padding-left:22px;">
                    <li>Latest job opportunities and career updates</li>
                    <li>Industry insights and professional trends</li>
                    <li>Tips to improve your skills and career</li>
                    <li>Platform news and exciting announcements</li>
                  </ul>

                  <div style="background-color:#eff6ff; border-radius:8px; padding:16px; margin-top:25px;">
                    <p style="margin:0; color:#1e40af; font-size:13px; text-align:center; line-height:1.6;">
                      Newsletter subscribed email:<br />
                      <strong>${email}</strong>
                    </p>
                  </div>

                  <p style="color:#64748b; font-size:13px; line-height:1.7; text-align:center; margin:25px 0 0;">
                    Stay connected and keep moving forward with Aspiro!
                  </p>

                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td align="center" style="background-color:#f8fafc; padding:22px 20px; border-top:1px solid #e2e8f0;">
                  <p style="margin:0 0 8px; color:#64748b; font-size:12px;">
                    You're receiving this email because you subscribed to the Aspiro newsletter.
                  </p>
                  <p style="margin:0; color:#94a3b8; font-size:12px;">
                    &copy; ${new Date().getFullYear()} Aspiro. All rights reserved.
                  </p>
                </td>
              </tr>

            </table>

          </td>
        </tr>
      </table>

    </body>
    </html>
  `;

      await this._emailService.sendEmail(email, 'Welcome to Aspiro Newsletter', content)
      return newSubscription._id as string;
    } else {
      return null;
    }
  }
}
