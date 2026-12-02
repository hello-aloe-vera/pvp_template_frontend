export interface ParsedCookie {
    user: string;
    pass: string;
}

export default function cookieParser(cookie: string): ParsedCookie {
    const x = cookie.toString()
    const y = x.split('; ')
    const cookieJSON: ParsedCookie = { user: "", pass: "" }
    for (var i = 0; i < y.length; i++) {
        let field = y[i].split("=")
        let property = field[0]
        let value = field[1]

        if (property == "username") {
            cookieJSON.user = value ?? ""
        } else if (property == "pass") {
            cookieJSON.pass = value ?? ""
        }
    }
    return cookieJSON
}
