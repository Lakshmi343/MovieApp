import express from 'express';
import { 
  searchMovies, 
  saveMovie, 
  getSavedMovies, 
  deleteMovie 
} from '../controllers/movieController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

router.get('/search',  searchMovies);
router.post('/save', authenticateToken, saveMovie);
router.get('/list', authenticateToken, getSavedMovies);
router.delete('/:imdbID', authenticateToken, deleteMovie);

export default router;