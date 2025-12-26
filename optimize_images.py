
import os
from PIL import Image

# Directories to scan
directories = [
    r'c:\Users\alovr\Desktop\Muay-thai-gym\public\images',
    r'c:\Users\alovr\Desktop\Muay-thai-gym\images' # Check this one too just in case
]

def convert_images():
    for directory in directories:
        if not os.path.exists(directory):
            print(f"Directory not found: {directory}")
            continue

        print(f"Scanning {directory}...")
        for filename in os.listdir(directory):
            if filename.lower().endswith(('.png', '.jpg', '.jpeg')):
                filepath = os.path.join(directory, filename)
                name, ext = os.path.splitext(filename)
                webp_path = os.path.join(directory, f"{name}.webp")
                
                # Skip if webp already exists and is newer
                if os.path.exists(webp_path):
                     # Simple check: if source is strictly older, skip. 
                     # Actually, let's force overwrite to ensure quality settings applied.
                     pass

                try:
                    with Image.open(filepath) as img:
                        print(f"Converting {filename}...")
                        # Save as WebP
                        img.save(webp_path, 'WEBP', quality=85)
                        
                        # Calculate savings
                        original_size = os.path.getsize(filepath)
                        new_size = os.path.getsize(webp_path)
                        saving = 100 - (new_size / original_size * 100)
                        print(f"  -> Saved {saving:.2f}% ({original_size/1024:.0f}KB -> {new_size/1024:.0f}KB)")
                        
                except Exception as e:
                    print(f"Failed to convert {filename}: {e}")

if __name__ == "__main__":
    # Ensure Pillow is installed
    try:
        import PIL
        convert_images()
    except ImportError:
        print("Pillow not installed. Please run: pip install Pillow")
