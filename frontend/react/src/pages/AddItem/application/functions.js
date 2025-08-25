import { toast } from 'react-toastify';
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';

// Appwrite SDK
import { Client, Storage } from 'appwrite';

/**
 * Setup Appwrite Client
 */
const client = new Client()
  .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT) // e.g. http://localhost:8080/v1
  .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);

const storage = new Storage(client);

/**
 * Uploads a file to Appwrite Storage
 * @param {File} file
 * @returns {Promise<string?>} url
 */
export async function handleUpload(file) {
  if (!file) {
    alert('Please choose a file first!');
    return null;
  }

  try {
    // Compress image
    const compressedImage = await compressImage(file);
    if (!compressedImage) {
      console.error('Error compressing image');
      return null;
    }

    // Convert Blob → File (Appwrite needs File with a name)
    const convertedFile = new File([compressedImage], file.name, { type: file.type });

    // Upload to Appwrite bucket
    const bucketId = import.meta.env.VITE_APPWRITE_BUCKET_ID;
    const fileId = uuidv4(); // generate unique ID for file

    const uploadedFile = await storage.createFile(bucketId, fileId, convertedFile);

    // Get preview URL
    const url = storage.getFilePreview(bucketId, uploadedFile.$id).toString();
    return url;
  } catch (error) {
    console.error('Appwrite Upload Error:', error);
    return null;
  }
}

/**
 * Saves data to backend
 * @param {Object} data
 * @param {string} data.listedBy - The ID of the user who listed the item.
 * @param {string} data.name - The name of the item.
 * @param {string} data.description - The description of the item.
 * @param {string} data.price - The price of the item.
 * @param {string} data.file - The file of the item.
 *
 * @returns {Promise<boolean>} true if successful, false otherwise
 */
export async function addItem(data) {
  const { listedBy, name, description, price, file } = data;

  try {
    const img = await handleUpload(file);

    const res = await axios.post(import.meta.env.VITE_API_URL + '/list/addItem', {
      listedBy,
      name,
      description,
      images: [img],
      price,
      comments: []
    });

    if (res.data.statusCode === 200) {
      toast.success(res.data.message);
      return true;
    } else {
      toast.error(res.data.message);
      return false;
    }
  } catch (err) {
    console.warn(err);
    toast.error('Error uploading image');
    return false;
  }
}

async function compressImage(file) {
  const Compressor = (await import('compressorjs')).default;

  let compressedImage = undefined;
  try {
    compressedImage = await new Promise((resolve, reject) => {
      new Compressor(file, {
        quality: 0.6,
        height: 400,
        width: 800,
        success: resolve,
        error: reject
      });
    });
  } catch (error) {
    console.error(error);
  }

  return compressedImage;
}
