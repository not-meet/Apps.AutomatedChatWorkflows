import {
    IModify,
    IPersistence,
    IRead,
} from '@rocket.chat/apps-engine/definition/accessors';
import { BlockElementType, TextObjectType } from '@rocket.chat/ui-kit';
import { UIKitSurfaceType,  } from '@rocket.chat/apps-engine/definition/uikit';
import { TriggerResponseData } from '../utils/PersistenceMethods';

export enum EditWorkflowModalEnum {
    VIEW_ID = 'edit_workflow_modal',
    USERS_BLOCK = 'edit_users_block',
    USERS_ACTION = 'users',
    CHANNELS_BLOCK = 'edit_channels_block',
    CHANNELS_ACTION = 'channels',
    CONDITION_BLOCK = 'edit_condition_block',
    CONDITION_ACTION = 'condition',
    ACTION_BLOCK = 'edit_action_block',
    ACTION_ACTION = 'action',
    RESPONSE_BLOCK = 'edit_response_block',
    RESPONSE_ACTION = 'response',
    NOTIFY_BLOCK = 'edit_notify_block',
    NOTIFY_ACTION = 'notify',
    ACTIVE_BLOCK = 'edit_active_block',
    ACTIVE_ACTION = 'active',
}

export async function createEditWorkflowModal(
    workflow: TriggerResponseData
): Promise<any> {
    const blocks: any[] = [];

    // Header
    blocks.push({
        type: 'section',
        text: {
            type: TextObjectType.MRKDWN,
            text: `*Edit Workflow*\n_ID: \`${workflow.id}\`_`,
        },
    });

    blocks.push({ type: 'divider' });

    // User input
    blocks.push({
        type: 'input',
        blockId: EditWorkflowModalEnum.USERS_BLOCK,
        label: {
            type: TextObjectType.PLAIN_TEXT,
            text: 'User',
        },
        element: {
            type: 'plain_text_input',
            actionId: EditWorkflowModalEnum.USERS_ACTION,
            placeholder: {
                type: TextObjectType.PLAIN_TEXT,
                text: 'Enter username',
            },
            initialValue: workflow.trigger?.user || '',
        },
    });

    // Channel input
    blocks.push({
        type: 'input',
        blockId: EditWorkflowModalEnum.CHANNELS_BLOCK,
        label: {
            type: TextObjectType.PLAIN_TEXT,
            text: 'Channel',
        },
        element: {
            type: 'plain_text_input',
            actionId: EditWorkflowModalEnum.CHANNELS_ACTION,
            placeholder: {
                type: TextObjectType.PLAIN_TEXT,
                text: 'Enter channel name',
            },
            initialValue: workflow.trigger?.channel || '',
        },
    });

    // Condition input
    blocks.push({
        type: 'input',
        blockId: EditWorkflowModalEnum.CONDITION_BLOCK,
        label: {
            type: TextObjectType.PLAIN_TEXT,
            text: 'Trigger Condition',
        },
        element: {
            type: 'plain_text_input',
            actionId: EditWorkflowModalEnum.CONDITION_ACTION,
            placeholder: {
                type: TextObjectType.PLAIN_TEXT,
                text: 'Enter trigger phrase',
            },
            initialValue: workflow.trigger?.condition || '',
        },
    });

    // Action dropdown
    const actionOptions = [
        { text: 'Send Message', value: 'send-message' },
        { text: 'Reply to Message', value: 'reply-message' },
        { text: 'Delete Message', value: 'delete-message' },
    ];

    const currentAction = workflow.response?.action || 'send-message';
    const selectedAction = actionOptions.find(opt => opt.value === currentAction);

    blocks.push({
        type: 'input',
        blockId: EditWorkflowModalEnum.ACTION_BLOCK,
        label: {
            type: TextObjectType.PLAIN_TEXT,
            text: 'Action',
        },
        element: {
            type: BlockElementType.STATIC_SELECT,
            actionId: EditWorkflowModalEnum.ACTION_ACTION,
            placeholder: {
                type: TextObjectType.PLAIN_TEXT,
                text: 'Select action',
            },
            initialOption: {
                text: {
                    type: TextObjectType.PLAIN_TEXT,
                    text: selectedAction?.text || 'Send Message',
                },
                value: selectedAction?.value || 'send-message',
            },
            options: actionOptions.map(opt => ({
                text: {
                    type: TextObjectType.PLAIN_TEXT,
                    text: opt.text,
                },
                value: opt.value,
            })),
        },
    });

    // Response input
    blocks.push({
        type: 'input',
        blockId: EditWorkflowModalEnum.RESPONSE_BLOCK,
        label: {
            type: TextObjectType.PLAIN_TEXT,
            text: 'Response Message',
        },
        element: {
            type: 'plain_text_input',
            actionId: EditWorkflowModalEnum.RESPONSE_ACTION,
            multiline: true,
            placeholder: {
                type: TextObjectType.PLAIN_TEXT,
                text: 'Enter response message',
            },
            initialValue: workflow.response?.message || '',
        },
        optional: true,
    });

    // Notification dropdown
    const notifyOptions = [
        { text: 'Yes', value: 'true' },
        { text: 'No', value: 'false' },
    ];

    const selectedNotify = workflow.toNotify ? notifyOptions[0] : notifyOptions[1];

    blocks.push({
        type: 'input',
        blockId: EditWorkflowModalEnum.NOTIFY_BLOCK,
        label: {
            type: TextObjectType.PLAIN_TEXT,
            text: 'Enable Notifications',
        },
        element: {
            type: BlockElementType.STATIC_SELECT,
            actionId: EditWorkflowModalEnum.NOTIFY_ACTION,
            placeholder: {
                type: TextObjectType.PLAIN_TEXT,
                text: 'Select preference',
            },
            initialOption: {
                text: {
                    type: TextObjectType.PLAIN_TEXT,
                    text: selectedNotify.text,
                },
                value: selectedNotify.value,
            },
            options: notifyOptions.map(opt => ({
                text: {
                    type: TextObjectType.PLAIN_TEXT,
                    text: opt.text,
                },
                value: opt.value,
            })),
        },
    });

    // Active status dropdown
    const activeOptions = [
        { text: 'Enabled', value: 'true' },
        { text: 'Disabled', value: 'false' },
    ];

    const selectedActive = workflow.isActive ? activeOptions[0] : activeOptions[1];

    blocks.push({
        type: 'input',
        blockId: EditWorkflowModalEnum.ACTIVE_BLOCK,
        label: {
            type: TextObjectType.PLAIN_TEXT,
            text: 'Workflow Status',
        },
        element: {
            type: BlockElementType.STATIC_SELECT,
            actionId: EditWorkflowModalEnum.ACTIVE_ACTION,
            placeholder: {
                type: TextObjectType.PLAIN_TEXT,
                text: 'Select status',
            },
            initialOption: {
                text: {
                    type: TextObjectType.PLAIN_TEXT,
                    text: selectedActive.text,
                },
                value: selectedActive.value,
            },
            options: activeOptions.map(opt => ({
                text: {
                    type: TextObjectType.PLAIN_TEXT,
                    text: opt.text,
                },
                value: opt.value,
            })),
        },
    });

    return {
        id: `${EditWorkflowModalEnum.VIEW_ID}---${workflow.id}`,
        type: UIKitSurfaceType.MODAL,
        title: {
            type: TextObjectType.PLAIN_TEXT,
            text: 'Edit Workflow',
        },
        blocks,
        close: {
            type: 'button',
            text: {
                type: TextObjectType.PLAIN_TEXT,
                text: 'Cancel',
            },
        },
        submit: {
            type: 'button',
            text: {
                type: TextObjectType.PLAIN_TEXT,
                text: 'Save Changes',
            },
        },
    };
}