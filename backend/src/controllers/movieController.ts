import { Request, Response } from 'express';
import axios from 'axios';
import User, { IUser } from '../models/User';

interface AuthRequest extends Request {
  user?: IUser;
}

export const searchMovies = async (req: Request, res: Response) => {
  try {
    const { title } = req.query;

    if (!title) {
      return res.status(400).json({ message: 'Title query parameter is required' });
    }

    const response = await axios.get(`http://www.omdbapi.com/`, {
      params: {
        apikey: process.env.OMDB_API_KEY,
        s: title
      }
    });

    if (response.data.Error) {
      return res.status(404).json({ message: response.data.Error });
    }

    const filteredMovies = response.data.Search.map((movie: any) => ({
      title: movie.Title,
      year: movie.Year,
      poster: movie.Poster,
      imdbID: movie.imdbID
    }));

    res.json(filteredMovies);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const saveMovie = async (req: AuthRequest, res: Response) => {
  try {
    const { title, year, poster, imdbID } = req.body;

    if (!title || !year || !poster || !imdbID) {
      return res.status(400).json({ message: 'All movie details are required' });
    }

    const user = await User.findById(req.user!._id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    
    const movieExists = user.movies.some(movie => movie.imdbID === imdbID);
    if (movieExists) {
      return res.status(400).json({ message: 'Movie already saved' });
    }

    user.movies.push({ title, year, poster, imdbID });
    await user.save();

    res.status(201).json({ message: 'Movie saved successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const getSavedMovies = async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.user!._id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user.movies);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const deleteMovie = async (req: AuthRequest, res: Response) => {
  try {
    const { imdbID } = req.params;

    const user = await User.findById(req.user!._id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.movies = user.movies.filter(movie => movie.imdbID !== imdbID);
    await user.save();

    res.json({ message: 'Movie deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};