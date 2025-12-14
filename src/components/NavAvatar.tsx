'use client';

import { UserIcon, SettingsIcon, BellIcon, LogOutIcon, CreditCardIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
// import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from '@/components/ui/dropdown-menu'
import { useRouter } from 'next/navigation';
// import { useAccount } from '@/contexts/UserContext';
import { useConfirm } from '@/contexts/ConfirmationContext';

// import { useUser } from '@/contexts/UserContext';

const listItems = [
  {
    icon: UserIcon,
    property: 'Profile',
    disabled: false,
  },
  {
    icon: SettingsIcon,
    property: 'Settings',
    disabled: false,
  },
  {
    icon: CreditCardIcon,
    property: 'Billing',
    disabled: true,
  },
  {
    icon: BellIcon,
    property: 'Notifications',
    disabled: true,
  }, 
]

const NavAvatar = ({user}:{user:any}) => {
  // const { user: user} = useUser();

  const { confirm } = useConfirm();
  // const { logout } = useAccount();
  const router = useRouter();
  
  const handleLogout = async () => {
    const isConfirm = await confirm(' Bạn muốn thoát tài khoản?','Đăng xuất');
    if(!isConfirm) return;

    try{
      // await logout();
      await fetch("/api/auth/session-logout", { method: "POST" });
      
      if(!!window) { window.location.href = "/" }
      else {router.push('/');}
    } catch(err: any) {
      alert(err.message)
    } 
  };

  const handleItemClick = (action: string) => {
    console.log(`Dropdown item clicked: ${action}`);
    if (action === "Profile") {
      router.push('/profile')
    } else if (action === "Settings") {
      router.push('/settings')
    }
  };

  if(!user) return <></>;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant='secondary' size='icon' className='overflow-hidden rounded-full cursor-pointer'>
          <img src='https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png' alt='Hallie Richards' />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end' className='w-56'>
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuGroup>
          {listItems.map((item, index) => (
            <DropdownMenuItem key={index} onSelect={() => handleItemClick(item.property)} disabled={item.disabled} className='cursor-pointer'>
              <item.icon />
              <span className='text-popover-foreground'>{item.property}</span>
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator />
          <DropdownMenuItem variant='destructive' onSelect={handleLogout} className='cursor-pointer'>
            <LogOutIcon /> <span>Đăng xuất</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default NavAvatar
