import bcrypt from 'bcrypt'
const saltRounds = 10

const hashPassword = async (pass: string) => {
    try {
        const hashedPass = await bcrypt.hashSync(pass, saltRounds)
    
        return hashedPass
    } catch (error) {
        throw new Error('Problem occured while hashing password.')
    }
}

export default hashPassword