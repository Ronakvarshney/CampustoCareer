import Google from "next-auth/providers/google";
import LinkedIn from "next-auth/providers/linkedin";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "../../../../../lib/prisma";
import bcrypt from "bcrypt"
import { signIn } from "next-auth/react";
import NextAuth from "next-auth";


export const authOptions = {
    providers: [
        Google({
            clientId: '',
            clientSecret: ''
        }),
        LinkedIn({
            clientId: '',
            clientSecret: ''
        }),
        Credentials({
            name: "credentials",
            credentials: {
                email: {},
                password: {},
                role: {}
            },
            async authorize(credentials) {
                console.log(credentials?.email)
                const userdata = await prisma.user.findUnique({
                    where: {
                        email: credentials?.email
                    }
                });
                if (!userdata) {
                    return null;
                }
                if (!userdata.password?.startsWith("$2b$")){
                    
                    const hashpassword = await bcrypt.hash(userdata.password, 10);
                    await prisma.user.update({
                        where: { email: credentials?.email }, data: { password: hashpassword }
                    });
                    userdata.password = hashpassword ;
                }
                
                const ispasswordValid = await bcrypt.compare(credentials?.password, userdata.password);
                console.log("name")
                if (!ispasswordValid) {
                    return null;
                }
                console.log("user")

                return userdata;
            }
        })
    ],

    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
                token.role = user.role;
            }

            return token;
        },
        async session({ session, token }) {
            if (token) {
                session.user.id = token.id;
                session.user.role = token.role;
            }

            return session;
        }
    },
    pages: {
        signIn: '/login'
    },
    secret: "ronak"
}

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };