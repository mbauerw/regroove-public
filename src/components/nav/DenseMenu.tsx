import * as React from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Divider from '@mui/material/Divider';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Check from '@mui/icons-material/Check';
import { MdAccountCircle } from "react-icons/md";
import { useSession, signOut, signIn } from 'next-auth/react';
import { Session } from 'inspector/promises';
import { FaSignOutAlt } from "react-icons/fa";
import Image from 'next/image';
import { LuSettings } from "react-icons/lu";
import { FaSpotify, FaHeadphonesAlt } from "react-icons/fa";
import Link from 'next/link';
import { useRouter } from 'next/navigation';



interface DenseMenuProps {
  title?: string;

}

const DenseMenu: React.FC<DenseMenuProps> =({title = 'ACCOUNT'}) => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const { data: session, status } = useSession();
  const router = useRouter();

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  
  return (
    <div className='flex justify-center items-center'>
      <button
        id="dense-menu-button"
        aria-controls={open ? 'dense-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
        className='flex justify-center items-center'
      >
        <MdAccountCircle className='bg-black text-gray-400 rounded-full w-8 h-8' />
      </button>

      <Menu
        id="dense-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        disableScrollLock
        MenuListProps={{
          dense: true,
          'aria-labelledby': 'dense-menu-button',
        }}
        PaperProps={{
          sx: { 
            width: 220, 
            maxHeight: 300,
            backgroundColor: '#000000',
            color: '#e5e5e5', // neutral-200
          },
        }}
        
      >
        <MenuItem 
          onClick={handleClose}
          sx={{
            color: '#e5e5e5',
            '&:hover': {
              backgroundColor: '#1a1a1a',
            }
          }}
          className='flex flex-row justify-start gap-5'
        >
        <Image src='/headphone-user-white.png' alt='d' height={16} width={15} className=''></Image>  <ListItemText>{session?.user.name}</ListItemText>
        </MenuItem>
        <MenuItem 
          sx={{
            color: '#e5e5e5',
            '&:hover': {
              backgroundColor: '#1a1a1a',
            }
          }}
          className='flex flex-row justify-start gap-5'
        >
          <Image src='/Spotify_Primary_Logo_RGB_Green.png' alt='d' height={16} width={15} className=''></Image><Link href="https://www.spotify.com" target="_blank" rel="noopener noreferrer">Spotify</Link>
        </MenuItem>
        <MenuItem 
          onClick={handleClose}
          sx={{
            color: '#e5e5e5',
            '&:hover': {
              backgroundColor: '#1a1a1a',
            }
          }}
        >
          <ListItemText inset>Double</ListItemText>
        </MenuItem>
        <MenuItem 
          onClick={handleClose}
          sx={{
            color: '#e5e5e5',
            '&:hover': {
              backgroundColor: '#1a1a1a',
            }
          }}
        >
          <ListItemIcon sx={{ color: '#e5e5e5' }}>
            <Check fontSize="small" />
          </ListItemIcon>
          <ListItemText>Custom: 1.2</ListItemText>
        </MenuItem>
        <Divider sx={{ backgroundColor: '#404040' }} />
        <MenuItem 
          onClick={handleClose}
          sx={{
            color: '#e5e5e5',
            '&:hover': {
              backgroundColor: '#1a1a1a',
            }
          }}
        >
          <ListItemText>Add space before paragraph</ListItemText>
        </MenuItem>
        <MenuItem 
          onClick={handleClose}
          sx={{
            color: '#e5e5e5',
            '&:hover': {
              backgroundColor: '#1a1a1a',
            }
          }}
          className='flex flex-row justify-start gap-5'
        >
          <LuSettings /><ListItemText>Settings</ListItemText>
        </MenuItem>
        <Divider sx={{ backgroundColor: '#404040' }} />
        <MenuItem 
          onClick={session ? () => signOut({ callbackUrl: '/' }) : () => router.push('/login')}
          sx={{
            color: '#e5e5e5',
            '&:hover': {
              backgroundColor: '#1a1a1a',
            }
          }}
          className='flex flex-row justify-start gap-5'
        >
         <FaSignOutAlt /> <ListItemText><p> {session ? 'Sign-out' : 'Sign-in'} </p></ListItemText>
        </MenuItem>
      </Menu>
    </div>
  );
}

export default DenseMenu;