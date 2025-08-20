import mongoose, { Document, Schema } from 'mongoose';

export interface IMovie {
  title: string;
  year: string;
  poster: string;
  imdbID: string;
}

export interface IUser extends Document {
  email: string;
  password: string;
  movies: IMovie[];
}

const MovieSchema: Schema = new Schema({
  title: { type: String, required: true },
  year: { type: String, required: true },
  poster: { type: String, required: true },
  imdbID: { type: String, required: true, unique: true }
});

const UserSchema: Schema = new Schema({
  email: { 
    type: String, 
    required: true, 
    unique: true 
  },
  password: { 
    type: String, 
    required: true 
  },
  movies: [MovieSchema]
});

export default mongoose.model<IUser>('User', UserSchema);