import { z } from  "zod";
import type { registerSchema } from "../schemas/auth";

export type RegisterFormData = z.infer<typeof registerSchema>

const Register = () => {
  return (
    <div>Register</div>
  )
}

export default Register