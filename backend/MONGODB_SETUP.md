# MongoDB Setup Instructions

## Environment Variables

Create a `.env` file in the `backend` directory with the following:

```env
# MongoDB Connection
# Replace YOUR_PASSWORD with your actual MongoDB password
MONGODB_URI=mongodb+srv://lokii005:YOUR_PASSWORD@cluster0.tmgp9.mongodb.net/vibecommerce?retryWrites=true&w=majority&appName=Cluster0

# Or use individual components:
# MONGODB_USER=lokii005
# MONGODB_PASSWORD=YOUR_PASSWORD
# MONGODB_CLUSTER=cluster0.tmgp9.mongodb.net
# MONGODB_DB=vibecommerce

# Set persistence mode to 'mongo'
PERSISTENCE=mongo

# Other settings
PORT=4000
CORS_ORIGIN=http://localhost:5173
SESSION_SECRET=your-secret-key-here
USE_FAKE_API=false
```

## Important Notes

1. **Replace `YOUR_PASSWORD`** with your actual MongoDB Atlas password
2. If your password contains special characters, URL-encode them:
   - `@` becomes `%40`
   - `#` becomes `%23`
   - `$` becomes `%24`
   - etc.

3. The database will automatically create collections:
   - `users` - for user accounts
   - `carts` - for shopping carts
   - `products` - for product cache (optional)

4. The app will fall back to memory store if MongoDB connection fails

## Testing Connection

After setting up the `.env` file, start the server:
```bash
npm start
```

You should see: `✅ MongoDB connected successfully`

