import { inject, injectable } from 'tsyringe';
import {
  DuplicateEmailError,
  DuplicateMobileError,
  VerificationPendingError,
} from '../../../domain/errors/AppError';
import IUserRepository from '../../../domain/interfaces/IUserRepo';
import { generateCode } from '../../../utilities/generateCode';
import { CreateUserDto } from '../../DTOs/user/createUser.dto';
import UserDTO from '../../DTOs/user/user.dto';
import hashPassword from '../../Services/hashPassword';
import ICreateUserUseCase from '../../interfaces/usecases/user/ICreateUser.usecase';
import IEmailService from '../../interfaces/services/IEmailService';
import UserMapper from '../../mappers/user/User.mapperClass';

@injectable()
export default class CreateUserUseCase implements ICreateUserUseCase {
  constructor(
    @inject('IUserRepository') private readonly _repo: IUserRepository,
    @inject('IEmailService') private _emailService: IEmailService,
    @inject('UserMapper') private _mapper: UserMapper
  ) {}

  async execute(createUserDto: CreateUserDto): Promise<UserDTO | null> {
    const newUser = this._mapper.dtoToUser(createUserDto);

    //check if the email is already linked with another user
    const isExistingEmail = await this._repo.findByEmail(newUser.email);
    if (isExistingEmail) {
      if (!isExistingEmail.isVerified) {
        throw new VerificationPendingError();
      } else {
        throw new DuplicateEmailError();
      }
    }

    //check if the mobile number is already linked
    const isExistingMobile = await this._repo.findByPhone(newUser.phone);

    if (isExistingMobile) {
      throw new DuplicateMobileError();
    }

    //hash the password
    if (newUser.password) {
      newUser.password = await hashPassword(newUser.password, 10);
    }

    const otp: string = generateCode();
    const otpExpiresAt: Date = new Date(Date.now() + 2 * 60 * 1000);
    const subject: string = 'Email Verification';

    // const content: string = `
    //             <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 5px;">
    //   <h2 style="text-align: center; color: #333;">${subject}</h2>
    //   <p>Hello,</p>
    //   <p>Thank you for registering with <strong>Aspiro</strong>. To activate your account and start using our platform, please verify your email. Your otp for verification <span style="font-weight:'bold';">${otp}</span></p>
    //   <p>If you did not initiate this registration, you can safely ignore this email.</p>
    //   <p style="font-size: 14px; color: #888;">Note: This is a test environment. If you have any concerns or questions, please contact the admin or your support team.</p>
    //   <p>Best regards,<br>Aspiro Team</p>
    // </div>
    //         `;
    const content: string = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>${subject}</title>
    </head>

    <body style="margin:0; padding:0; background-color:#f1f5f9; font-family:Arial, Helvetica, sans-serif;">

      <table width="100%" cellpadding="0" cellspacing="0" border="0"
        style="background-color:#f1f5f9; padding:40px 15px;">
        <tr>
          <td align="center">

            <table width="100%" cellpadding="0" cellspacing="0" border="0"
              style="max-width:560px; background-color:#ffffff; border-radius:16px; overflow:hidden;">

              <!-- Header -->
              <tr>
                <td align="center"
                  style="background-color:#2563eb; padding:32px 20px;">
                  <h1 style="margin:0; color:#ffffff; font-size:30px; letter-spacing:1px;">
                    Aspiro
                  </h1>
                  <p style="margin:8px 0 0; color:#dbeafe; font-size:13px; letter-spacing:0.5px;">
                    Opportunities. Growth. Success.
                  </p>
                </td>
              </tr>

              <!-- Content -->
              <tr>
                <td style="padding:40px 35px 30px;">

                  <!-- Verification Icon -->
                  <div style="text-align:center; margin-bottom:24px;">
                    <div style="display:inline-block; background-color:#eff6ff; border-radius:50%; width:65px; height:65px; line-height:65px; font-size:30px;">
                      &#128274;
                    </div>
                  </div>

                  <h2 style="margin:0 0 15px; color:#1e293b; font-size:24px; text-align:center;">
                    Verify Your Email Address
                  </h2>

                  <p style="margin:0 0 25px; color:#64748b; font-size:15px; line-height:1.7; text-align:center;">
                    Welcome to Aspiro! We're excited to have you on board.
                    Please use the verification code below to activate your account
                    and get started.
                  </p>

                  <!-- OTP Section -->
                  <div style="background-color:#f8fafc; border:1px solid #dbeafe; border-radius:12px; padding:25px 15px; text-align:center;">

                    <p style="margin:0 0 12px; color:#64748b; font-size:12px; font-weight:bold; letter-spacing:1.5px; text-transform:uppercase;">
                      Your verification code
                    </p>

                    <div style="color:#2563eb; font-size:36px; font-weight:bold; letter-spacing:9px; padding-left:9px;">
                      ${otp}
                    </div>

                    <p style="margin:12px 0 0; color:#94a3b8; font-size:12px;">
                      Enter this code on the verification page.
                    </p>

                  </div>

                  <!-- Security Notice -->
                  <div style="margin-top:25px; padding:16px; background-color:#fff7ed; border-left:4px solid #f59e0b; border-radius:6px;">

                    <p style="margin:0 0 6px; color:#9a3412; font-size:13px; font-weight:bold;">
                      &#9888; Security reminder
                    </p>

                    <p style="margin:0; color:#9a3412; font-size:13px; line-height:1.6;">
                      Never share this verification code with anyone.
                      Aspiro will never ask you to disclose your OTP.
                    </p>

                  </div>

                  <p style="margin:25px 0 0; color:#64748b; font-size:13px; line-height:1.7; text-align:center;">
                    If you didn't request this verification code,
                    you can safely ignore this email. Your account won't be activated
                    without completing verification.
                  </p>

                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td align="center"
                  style="background-color:#f8fafc; padding:24px 20px; border-top:1px solid #e2e8f0;">

                  <p style="margin:0 0 8px; color:#475569; font-size:13px; font-weight:bold;">
                    The Aspiro Team
                  </p>

                  <p style="margin:0 0 12px; color:#94a3b8; font-size:12px;">
                    Helping you move forward.
                  </p>

                  <p style="margin:0; color:#94a3b8; font-size:11px;">
                    &copy; ${new Date().getFullYear()} Aspiro. All rights reserved.
                  </p>

                  <p style="margin:10px 0 0; color:#cbd5e1; font-size:10px;">
                    This is an automated email. Please do not reply.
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

    // Set OTP and expiry on the user entity itself, not in the session
    newUser.verificationToken = otp;
    newUser.otpExpiresAt = otpExpiresAt;

    console.log(otp); //Development only : Testing the value

    // 1. Save user to the database first to ensure data integrity.
    const result = await this._repo.create(newUser);

    // 2. Then, send the verification email.
    await this._emailService.sendEmail(newUser.email as string, subject, content);

    if (result) {
      const dto = this._mapper.userToUserDto(result);
      return dto;
    }

    return null;
  }
}
