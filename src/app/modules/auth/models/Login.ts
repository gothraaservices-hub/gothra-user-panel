import { HttpParams } from "@angular/common/http";

import { SigninFormGroupDefinition } from "../components/signin/SigninFormGroupDefinition";

import { environment } from "src/environments/environment";

export class Login {
    constructor(
        readonly username: string,
        readonly password: string,
        readonly grant_type: string,
        readonly client_id: string,
        readonly client_secret: string,

    ) { }

    static payload(form: SigninFormGroupDefinition): HttpParams {
        const body = new HttpParams()
            .set('username', form.email)
            .set('password', form.password)
            .set('grant_type', environment.GRANT_TYPE)
            .set('client_id', environment.CLIENT_ID)
            .set('client_secret', environment.CLIENT_SECRET)

        return body;
    }
}