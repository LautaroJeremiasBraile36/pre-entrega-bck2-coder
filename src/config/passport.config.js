import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { Strategy as GitHubStrategy } from "passport-github2";
import { userModel } from "../models/user.model.js";
import { cartModel } from "../models/cart.model.js";
import { createHash, isValidPassword } from "../utils.js";
import {
    JWT_SECRET,
    GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_CALLBACK_URL,
    GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET, GITHUB_CALLBACK_URL
} from "./env.js";

const cookieExtractor = (req) => req?.cookies?.jwt ?? null;

export const initializePassport = () => {

    passport.use("register", new LocalStrategy(
        { passReqToCallback: true, usernameField: "email" },
        async (req, email, password, done) => {
            try {
                const { first_name, last_name, age } = req.body;
                const exists = await userModel.findOne({ email });
                if (exists) return done(null, false, { message: "Email already registered" });

                const newCart = await cartModel.create({});
                const user = await userModel.create({
                    first_name,
                    last_name,
                    email,
                    age,
                    password: createHash(password),
                    cart: newCart._id
                });
                return done(null, user);
            } catch (error) {
                return done(error);
            }
        }
    ));

    passport.use("login", new LocalStrategy(
        { usernameField: "email" },
        async (email, password, done) => {
            try {
                const user = await userModel.findOne({ email });
                if (!user) return done(null, false, { message: "User not found" });
                if (!isValidPassword(user, password)) return done(null, false, { message: "Invalid password" });
                return done(null, user);
            } catch (error) {
                return done(error);
            }
        }
    ));

    passport.use("jwt", new JwtStrategy(
        {
            jwtFromRequest: ExtractJwt.fromExtractors([cookieExtractor]),
            secretOrKey: JWT_SECRET
        },
        async (jwtPayload, done) => {
            try {
                const user = await userModel.findById(jwtPayload._id);
                if (!user) return done(null, false, { message: "User not found" });
                return done(null, user);
            } catch (error) {
                return done(error);
            }
        }
    ));

    passport.use("google", new GoogleStrategy(
        {
            clientID: GOOGLE_CLIENT_ID,
            clientSecret: GOOGLE_CLIENT_SECRET,
            callbackURL: GOOGLE_CALLBACK_URL
        },
        async (accessToken, refreshToken, profile, done) => {
            try {
                const email = profile.emails[0].value;
                let user = await userModel.findOne({ email });
                if (!user) {
                    const newCart = await cartModel.create({});
                    user = await userModel.create({
                        first_name: profile.name.givenName,
                        last_name: profile.name.familyName,
                        email,
                        age: 0,
                        password: "OAUTH_NO_PASSWORD",
                        cart: newCart._id
                    });
                }
                return done(null, user);
            } catch (error) {
                return done(error);
            }
        }
    ));

    passport.use("github", new GitHubStrategy(
        {
            clientID: GITHUB_CLIENT_ID,
            clientSecret: GITHUB_CLIENT_SECRET,
            callbackURL: GITHUB_CALLBACK_URL
        },
        async (accessToken, refreshToken, profile, done) => {
            try {
                const email = profile.emails?.[0]?.value ?? `${profile.username}@github.com`;
                let user = await userModel.findOne({ email });
                if (!user) {
                    const newCart = await cartModel.create({});
                    user = await userModel.create({
                        first_name: profile.displayName || profile.username,
                        last_name: "",
                        email,
                        age: 0,
                        password: "OAUTH_NO_PASSWORD",
                        cart: newCart._id
                    });
                }
                return done(null, user);
            } catch (error) {
                return done(error);
            }
        }
    ));
};
