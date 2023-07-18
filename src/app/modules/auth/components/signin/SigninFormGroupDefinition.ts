import { email, notEmpty, required } from "@rxweb/reactive-form-validators";

export class SigninFormGroupDefinition {
    @notEmpty({ message: 'Email is required' })
    @email({ message: 'Invalid email address' })
    email!: string;

    @required({ message: 'Password is required' })
    password!: string;
}