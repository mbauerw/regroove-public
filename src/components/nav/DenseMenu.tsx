import * as React from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Divider from '@mui/material/Divider';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Check from '@mui/icons-material/Check';
import Popover from '@mui/material/Popover';
import { MdAccountCircle } from "react-icons/md";
import { useSession, signOut, signIn } from 'next-auth/react';
import { Session } from 'inspector/promises';
import { FaSignOutAlt } from "react-icons/fa";
import Image from 'next/image';
import { LuSettings } from "react-icons/lu";
import { FaSpotify, FaHeadphonesAlt } from "react-icons/fa";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { MdOutlineHelpOutline } from "react-icons/md";
import { IoMdArrowBack } from "react-icons/io";

interface DenseMenuProps {
  title?: string;
}

const DenseMenu: React.FC<DenseMenuProps> = ({ title = 'ACCOUNT' }) => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [helpAnchorEl, setHelpAnchorEl] = React.useState<null | HTMLElement>(null);
  const [selectedFaq, setSelectedFaq] = React.useState<number | null>(null);
  const open = Boolean(anchorEl);
  const helpOpen = Boolean(helpAnchorEl);
  const { data: session, status } = useSession();
  const router = useRouter();

  const faqs = [
    {
      question: "My playlist isn't loading",
      answer: 'This usually occurs because the user is trying to ReGroove a "Spotify Recommended" playlist. Unfortunately Spotify does not give external applications access to their Recommended playlists. But fear not! If you want to ReGroove a Spotify Recommended playlist, make a copy by navigating to the playlist you want to ReGroove, select the options icon (three dots), and choose "Add to another playlist". You can then add it to an existing playlist or make a new playlist and ReGroove that!'
    },
    {
      question: "How do I know my personal information is Secure?",
      answer: "ReGroove has been built with industry standard OAuth authentication practices, which companies like Google and Spotify employ to allow users to safely sign up for trusted applications without exposing their personal information. All information associated with your Google or Spotify account remains safely stored on their servers, with applications like ReGroove only gaining access to basic information like name and email, while only being granted privileges you give the OK for."
    },
    {
      question: "I would rather not connect my Spotify. How can I access my new playlists?",
      answer: "Just visit the ReGroove user profile in the Spotify App ",
      link: {
        text: "here",
        url: "https://open.spotify.com/user/31f6f6d7iovpo5mj4y4fxd4lyqjq"
      },
      afterLink: ". All playlists not associated with a personal Spotify account are anonymized and hosted on the ReGroove profile."
    },
    {
      question: "How do I disconnect my Spotify account?",
      answer: "To disconnect your Spotify account, click on the 'Spotify' link in the menu or visit Spotify's website, log in with your credentials, and navigate to Account. Scroll down to Security and Privacy and select Manage apps. Remove Access for ReGroove and ReGroove will no longer have access to your personal information or Spotify credentials."
    },
  ];

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleHelpClick = (event: React.MouseEvent<HTMLElement>) => {
    setHelpAnchorEl(event.currentTarget);
  };

  const handleHelpClose = () => {
    setHelpAnchorEl(null);
    setSelectedFaq(null);
  };

  const handleFaqClick = (index: number) => {
    setSelectedFaq(index);
  };

  const handleBackToFaqs = () => {
    setSelectedFaq(null);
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
            color: '#e5e5e5',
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
          <Image src='/headphone-user-white.png' alt='d' height={16} width={15} className=''></Image>
          <ListItemText>{session?.user.name}</ListItemText>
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
          <Image src='/Spotify_Primary_Logo_RGB_Green.png' alt='d' height={16} width={15} className=''></Image>
          <Link href="https://www.spotify.com" target="_blank" rel="noopener noreferrer">Spotify</Link>
        </MenuItem>
        <MenuItem
          onClick={handleHelpClick}
          sx={{
            color: '#e5e5e5',
            '&:hover': {
              backgroundColor: '#1a1a1a',
            }
          }}
          className='flex flex-row justify-start gap-5'
        >
          <MdOutlineHelpOutline />
          <ListItemText>Help</ListItemText>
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
          className='flex flex-row justify-start gap-5'
        >
          <LuSettings />
          <ListItemText>Settings</ListItemText>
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
          <FaSignOutAlt />
          <ListItemText><p> {session ? 'Sign-out' : 'Sign-in'} </p></ListItemText>
        </MenuItem>
      </Menu>

      {/* Help Modal */}
      <Popover
        open={helpOpen}
        anchorEl={helpAnchorEl}
        onClose={handleHelpClose}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        PaperProps={{
          sx: {
            width: 320,
            maxHeight: 400,
            backgroundColor: '#000000',
            color: '#e5e5e5',
            border: '1px solid #404040',
            marginLeft: 1,
          },
        }}
      >
        <div className='p-4'>
          {selectedFaq === null ? (
            <>
              <h3 className='text-lg font-semibold mb-4'>Help & FAQs</h3>
              <div className='flex flex-col gap-2'>
                {faqs.map((faq, index) => (
                  <button
                    key={index}
                    onClick={() => handleFaqClick(index)}
                    className='text-left p-3 rounded hover:bg-neutral-800 transition-colors'
                  >
                    <p className='text-sm text-neutral-200'>{faq.question}</p>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className='flex items-center gap-2 mb-4'>
                <button
                  onClick={handleBackToFaqs}
                  className='p-1 hover:bg-neutral-800 rounded'
                >
                  <IoMdArrowBack className='w-5 h-5' />
                </button>
                <h3 className='text-sm font-semibold'>Back to FAQs</h3>
              </div>
              <div>
                <h4 className='text-base font-semibold mb-3 text-neutral-100'>
                  {faqs[selectedFaq].question}
                </h4>
                <p className='text-sm text-neutral-300 leading-relaxed '>
                  {faqs[selectedFaq].answer}
                </p>
              </div>
            </>
          )}
        </div>
      </Popover>
    </div>
  );
}

export default DenseMenu;