# Troubleshooting Guide

## Fixed Issues

### 1. Module Permission Errors
**Problem**: `EPERM: operation not permitted` errors when running npm commands.

**Solution**: 
- Removed and reinstalled `node_modules`
- Used `--legacy-peer-deps` flag for compatibility
- All dependencies are now properly installed

### 2. Web Vitals Configuration
**Problem**: Web Vitals function needed proper error handling.

**Solution**:
- Added error handling in `webVitals.js`
- Configured to log to console by default
- Gracefully handles cases where web-vitals can't be loaded

### 3. Unused Imports
**Problem**: PropTypes was imported but not used in Dashboard component.

**Solution**: Removed unused PropTypes import.

## Running the Application

1. **Start the development server**:
   ```bash
   npm start
   ```

2. **If you encounter permission errors**, try:
   ```bash
   sudo chown -R $(whoami) ~/.npm
   npm install --legacy-peer-deps
   ```

3. **Clear cache and reinstall**:
   ```bash
   rm -rf node_modules package-lock.json
   npm cache clean --force
   npm install --legacy-peer-deps
   ```

## Common Issues

### Port Already in Use
If port 3000 is already in use:
- Kill the process: `lsof -ti:3000 | xargs kill -9`
- Or set a different port: `PORT=3001 npm start`

### Module Not Found
If you see "Module not found" errors:
- Delete `node_modules` and `package-lock.json`
- Run `npm install --legacy-peer-deps`

### Build Errors
If the build fails:
- Check for syntax errors in your code
- Run `npm run lint` to find issues
- Ensure all imports are correct

## Verification

To verify everything is working:
1. Run `npm start` - should start without errors
2. Open http://localhost:3000 in your browser
3. You should see the dashboard with Performance and Accessibility tabs
4. Try entering a URL and running an audit
