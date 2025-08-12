import { config } from "../config/app.config";
import jwt, { JwtPayload, SignOptions } from 'jsonwebtoken';


export type AccessTPayload = {
    userId: string;

};

type SignOptAndSecret = SignOptions & {
    secret:string;
};

const defaults: SignOptions = {
    audience: ["user"],
};

const accessTokenSignOptions: SignOptAndSecret = {
    expiresIn: "1d",
    secret:config.JWT_SECRET,
};


export const signJwtToken = (
    payload: AccessTPayload,
    options?: SignOptAndSecret,
) => {
    
    const {secret, ...opts} = options || accessTokenSignOptions;
    const token = jwt.sign(payload, secret, {
        ...defaults,
        ...opts,
    });

    const decodedToken = jwt.decode(token) as JwtPayload | null;
    const expiresAt = decodedToken?.exp ? decodedToken.exp * 1000 : null;


    return{
       token,
       expiresAt,
    };
};