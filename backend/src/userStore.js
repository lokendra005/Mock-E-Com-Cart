import { User } from './db.js';

export async function findUserByEmail(email) {
  try {
    const user = await User.findOne({ email: email.toLowerCase() });
    return user ? user.toObject() : null;
  } catch (error) {
    console.error('Error finding user by email:', error);
    return null;
  }
}

export async function findUserById(id) {
  try {
    const user = await User.findOne({ id });
    return user ? user.toObject() : null;
  } catch (error) {
    console.error('Error finding user by id:', error);
    return null;
  }
}

export async function createUser({ id, name, email, passwordHash }) {
  try {
    const user = new User({
      id,
      name,
      email: email.toLowerCase(),
      password_hash: passwordHash,
      created_at: new Date()
    });
    await user.save();
    return user.toObject();
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
}
