export const cookieOptions={
    httpOnly:true,
    secure:false,
    // secure:process. env.NODE_ENV === "production",
    sameSite:"lax",
    maxAge:1000*60*60*7
}