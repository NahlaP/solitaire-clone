'use client';

import type { IconButtonProps } from '@mui/material/IconButton';

import { m } from 'framer-motion';
import { useState, useCallback, useMemo } from 'react';

import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Badge from '@mui/material/Badge';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';
import SvgIcon from '@mui/material/SvgIcon';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';

import { useBoolean } from 'src/hooks/use-boolean';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';
import { varHover } from 'src/components/animate';
import { Scrollbar } from 'src/components/scrollbar';
import { CustomTabs } from 'src/components/custom-tabs';

import { NotificationItem } from './notification-item';

import type { NotificationItemProps } from './notification-item';
import { useNotificationStore } from 'src/store/useNotificationStore';
import { INotification, INotificationFilters } from 'src/types/notification';
import { useAuthContext } from 'src/auth/hooks';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export type NotificationsDrawerProps = IconButtonProps & {
  data?: INotification[];
};

export function NotificationsDrawer({ data = [], sx, ...other }: NotificationsDrawerProps) {
  const drawer = useBoolean();
  const { user } = useAuthContext();
  const { 
    notifications: mainNotfication, 
    counts,
    loading,
    error,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    fetchNotifications
  } = useNotificationStore();
  const tabsCount = useMemo(
    () => [
      {
        value: 'all',
        label: 'All',
        count: counts.total,
      },
      {
        value: 'unread',
        label: 'Unread',
        count: counts.unread,
      },
    ],
    [counts]
  );

  const [currentTab, setCurrentTab] = useState('all');

  const handleChangeTab = useCallback((event: React.SyntheticEvent, newValue: string) => {
    setCurrentTab(newValue);
    
    if (!user?.userId) return;
    
    // Fetch notifications based on tab
    const filters: INotificationFilters = {};
    if (newValue === 'unread') {
      filters.unreadOnly = true;
    }
    fetchNotifications(user.userId, filters);
  }, [fetchNotifications, user?.userId]);

  const [notifications, setNotifications] = useState(data);

  const totalUnRead = counts.unread;

  const handleMarkAllAsRead = () => {
    if (!user?.userId) return;
    markAllAsRead(user.userId);
  };

  const renderHead = (
    <Stack direction="row" alignItems="center" sx={{ py: 2, pl: 2.5, pr: 1, minHeight: 68 }}>
      <Typography variant="h6" sx={{ flexGrow: 1 }}>
        Notifications
      </Typography>

      <Tooltip title="Refresh">
        <IconButton 
          onClick={() => user?.userId && fetchNotifications(user.userId)} 
          disabled={loading || !user?.userId}
        >
          <Iconify icon="solar:refresh-bold-duotone" />
        </IconButton>
      </Tooltip>

      {!!totalUnRead && (
        <Tooltip title="Mark all as read">
          <IconButton color="primary" onClick={handleMarkAllAsRead} disabled={loading}>
            <Iconify icon="eva:done-all-fill" />
          </IconButton>
        </Tooltip>
      )}

      <IconButton onClick={drawer.onFalse} sx={{ display: { xs: 'inline-flex', sm: 'none' } }}>
        <Iconify icon="mingcute:close-line" />
      </IconButton>

      <IconButton>
        <Iconify icon="solar:settings-bold-duotone" />
      </IconButton>
    </Stack>
  );

  const renderTabs = (
    <CustomTabs variant="fullWidth" value={currentTab} onChange={handleChangeTab}>
      {tabsCount.map((tab) => (
        <Tab
          key={tab.value}
          iconPosition="end"
          value={tab.value}
          label={tab.label}
          icon={
            <Label
              variant={((tab.value === 'all' || tab.value === currentTab) && 'filled') || 'soft'}
              color={
                (tab.value === 'unread' && 'info') ||
                (tab.value === 'archived' && 'success') ||
                'default'
              }
            >
              {tab.count}
            </Label>
          }
        />
      ))}
    </CustomTabs>
  );

  const renderLoading = (
    <Box display="flex" justifyContent="center" alignItems="center" sx={{ py: 4 }}>
      <CircularProgress size={24} />
      <Typography variant="body2" sx={{ ml: 2 }}>
        Loading notifications...
      </Typography>
    </Box>
  );

  const renderError = (
    <Box sx={{ p: 2 }}>
      <Alert severity="error" variant="outlined">
        {error}
      </Alert>
    </Box>
  );

  const renderEmptyList = (
    <Box display="flex" justifyContent="center" alignItems="center" sx={{ py: 4 }}>
      <Typography variant="body2" color="text.secondary">
        No notifications found
      </Typography>
    </Box>
  );

  const renderList = (
    <Scrollbar>
      <Box component="ul">
        {mainNotfication?.length > 0 ? (
          mainNotfication.map((notification) => (
            <Box component="li" key={notification.notificationId} sx={{ display: 'flex' }}>
              <NotificationItem notification={notification} />
            </Box>
          ))
        ) : (
          renderEmptyList
        )}
      </Box>
    </Scrollbar>
  );

  const renderUnreadList = (
    <Scrollbar>
      <Box component="ul">
        {mainNotfication?.filter((item) => item.isRead !== true).length > 0 ? (
          mainNotfication
            .filter((item) => item.isRead !== true)
            .map((notification) => (
              <Box component="li" key={notification.notificationId} sx={{ display: 'flex' }}>
                <NotificationItem notification={notification} />
              </Box>
            ))
        ) : (
          renderEmptyList
        )}
      </Box>
    </Scrollbar>
  );

  return (
    <>
      <IconButton
        component={m.button}
        whileTap="tap"
        whileHover="hover"
        variants={varHover(1.05)}
        onClick={drawer.onTrue}
        sx={sx}
        {...other}
      >
        <Badge badgeContent={totalUnRead} color="error">
          <SvgIcon>
            {/* https://icon-sets.iconify.design/solar/bell-bing-bold-duotone/ */}
            <path
              fill="currentColor"
              d="M18.75 9v.704c0 .845.24 1.671.692 2.374l1.108 1.723c1.011 1.574.239 3.713-1.52 4.21a25.794 25.794 0 0 1-14.06 0c-1.759-.497-2.531-2.636-1.52-4.21l1.108-1.723a4.393 4.393 0 0 0 .693-2.374V9c0-3.866 3.022-7 6.749-7s6.75 3.134 6.75 7"
              opacity="0.5"
            />
            <path
              fill="currentColor"
              d="M12.75 6a.75.75 0 0 0-1.5 0v4a.75.75 0 0 0 1.5 0zM7.243 18.545a5.002 5.002 0 0 0 9.513 0c-3.145.59-6.367.59-9.513 0"
            />
          </SvgIcon>
        </Badge>
      </IconButton>

      <Drawer
        open={drawer.value}
        onClose={drawer.onFalse}
        anchor="right"
        slotProps={{ backdrop: { invisible: true } }}
        PaperProps={{ sx: { width: 1, maxWidth: 420 } }}
      >
        {renderHead}

        {renderTabs}

        {loading ? renderLoading : error ? renderError : (currentTab === 'all' ? renderList : renderUnreadList)}

        {/* <Box sx={{ p: 1 }}>
          <Button fullWidth size="large">
            View all
          </Button>
        </Box> */}
      </Drawer>
    </>
  );
}
