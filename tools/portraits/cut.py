# Détourage des 7 potes du mode Ultra (le fond de la photo disparaît, il ne reste que la personne)
import sys
from PIL import Image, ImageOps
from rembg import remove, new_session
U = '/mnt/user-data/uploads/'
SRC = {'Flo': '4475aae6-image.jpg', 'Paul': '1b494a80-image.jpg', 'Momo': '1730be5f-image.jpg', 'Lucas M.': 'dcafc659-image.jpg',
       'Lilian': 'b88d07ee-image.jpg', 'Kilian': '195745de-image.jpg', 'Isma': 'd046bb28-image.jpg'}
sess = new_session(sys.argv[1] if len(sys.argv) > 1 else 'isnet-general-use')
for n, f in SRC.items():
    im = ImageOps.exif_transpose(Image.open(U + f)).convert('RGB')
    out = remove(im, session=sess, alpha_matting=True, alpha_matting_foreground_threshold=235, alpha_matting_background_threshold=15, alpha_matting_erode_size=8)
    out.save(f'cut/{n}.png'); print(n, out.size)
