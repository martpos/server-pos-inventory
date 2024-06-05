import axios from 'axios';
import { Req, Res } from '../models';

export const favicon = async (_req: Req, res: Res) => {
  try {
    const response = await axios.get(
      'https://res.cloudinary.com/jeffersoncloud/image/upload/v1715885335/mart/tqh0oj2b2zo1nbjlcoxh.svg',
      {
        responseType: 'stream',
      },
    );
    res.setHeader('Content-Type', 'image/svg+xml');
    response.data.pipe(res);
  } catch (error) {
    res.status(500).send('Error fetching favicon');
  }
};
