import { email, minLength, notEmpty, required } from "@rxweb/reactive-form-validators";

export class SignupFormGroupDefinition {
    @notEmpty({ message: 'First name is required' })
    firstName!: string

    @required({ message: 'Last name is required' })
    lastName!: string

    @notEmpty({ message: 'Email is required.' })
    @email({ message: 'Email is invalid.' })
    email!: string;

    @notEmpty({ message: 'Password is required' })
    @minLength({ value: 8 })
    password!: string;
}