import {
    IModify,
    IPersistence,
    IRead,
    IUIKitSurfaceViewParam,
} from '@rocket.chat/apps-engine/definition/accessors';
import { TextObjectType } from '@rocket.chat/ui-kit';
import { UIKitSurfaceType } from '@rocket.chat/apps-engine/definition/uikit';
import { IUser } from '@rocket.chat/apps-engine/definition/users';
import { IRoom } from '@rocket.chat/apps-engine/definition/rooms';
import { BlockElementType } from '@rocket.chat/apps-engine/definition/uikit';

// Define your workflow interface
interface IWorkflow {
    id: string;
    command: string;
    toNotify: boolean;
    isActive: boolean;
    createdViaUI: boolean;
}

// Enum for contextual bar IDs
export enum WorkflowContextualBarEnum {
    VIEW_ID = 'workflow_list_contextual_bar',
    SEARCH_BLOCK_ID = 'workflow_search_block',
    SEARCH_ACTION_ID = 'workflow_search_action',
    CLOSE_ACTION_ID = 'workflow_close_action',
    CLOSE_BLOCK_ID = 'workflow_close_block',
    OVERFLOW_ACTION_ID = 'workflow_overflow_action',
    EDIT_ACTION_VALUE = 'edit',
    DELETE_ACTION_VALUE = 'delete',
}

export enum Modals {
    dispatchActionConfigOnInput = 'on_character_entered',
    dispatchActionConfigOnSelect = 'on_item_selected',
}

export async function listWorkflowContextualBar(
    user: IUser,
    read: IRead,
    persistence: IPersistence,
    modify: IModify,
    room: IRoom,
    chatWorkflows: IWorkflow[],
    uiWorkflows: IWorkflow[],
    searchValue?: string,
): Promise<IUIKitSurfaceViewParam> {
    const blocks: any[] = [];

    // Filter workflows based on search value
    const searchValueLowerCase = searchValue?.toLowerCase();

    console.log(`searched value ------------- ${searchValue}--------------`);
    let filteredChatWorkflows = chatWorkflows;
    let filteredUIWorkflows = uiWorkflows;

    if (searchValueLowerCase) {
        filteredChatWorkflows = chatWorkflows.filter((workflow) => {
            return (
                workflow.id.toLowerCase().includes(searchValueLowerCase) ||
                workflow.command.toLowerCase().includes(searchValueLowerCase)
            );
        });

        filteredUIWorkflows = uiWorkflows.filter((workflow) => {
            return (
                workflow.id.toLowerCase().includes(searchValueLowerCase) ||
                workflow.command.toLowerCase().includes(searchValueLowerCase)
            );
        });
    }

    // Sort workflows by command name
    const sortedChatWorkflows = filteredChatWorkflows.sort((a, b) => {
        return a.command.localeCompare(b.command);
    });

    const sortedUIWorkflows = filteredUIWorkflows.sort((a, b) => {
        return a.command.localeCompare(b.command);
    });

    // Search Input Block
    blocks.push({
        type: 'input',
        blockId: WorkflowContextualBarEnum.SEARCH_BLOCK_ID,
        label: {
            text: 'Search Workflows',
            type: TextObjectType.PLAINTEXT,
        },
        element: {
            type: 'plain_text_input',
            actionId: WorkflowContextualBarEnum.SEARCH_ACTION_ID,
            placeholder: {
                text: 'Search by ID or command...',
                type: TextObjectType.PLAINTEXT,
            },
            initialValue: searchValue || '',
            dispatchActionConfig: [Modals.dispatchActionConfigOnInput],
        },
    });

    // Divider
    blocks.push({
        type: 'divider',
    });

    // Chat-based Workflows Section
    if (sortedChatWorkflows.length > 0) {
        blocks.push({
            type: 'section',
            text: {
                type: TextObjectType.MRKDWN,
                text: '*Workflows Created via Chat*',
            },
        });

        blocks.push({
            type: 'divider',
        });

        sortedChatWorkflows.forEach((workflow) => {
            // Workflow Command Section with Overflow Menu
            blocks.push({
                type: 'section',
                text: {
                    type: TextObjectType.MRKDWN,
                    text: `*Command:* ${workflow.command.slice(0, 40)}`,
                },
                accessory: {
                    type: BlockElementType.OVERFLOW_MENU,
                    actionId: `${WorkflowContextualBarEnum.OVERFLOW_ACTION_ID}_${workflow.id}`,
                    options: [
                        {
                            text: {
                                type: TextObjectType.PLAIN_TEXT,
                                text: '✏️ Edit',
                            },
                            value: `${WorkflowContextualBarEnum.EDIT_ACTION_VALUE}_${workflow.id}`,
                        },
                        {
                            text: {
                                type: TextObjectType.PLAIN_TEXT,
                                text: '🗑️ Delete',
                            },
                            value: `${WorkflowContextualBarEnum.DELETE_ACTION_VALUE}_${workflow.id}`,
                        },
                    ],
                },
            });

            // Workflow Details Context
            blocks.push({
                type: 'context',
                elements: [
                    {
                        type: TextObjectType.MRKDWN,
                        text: `*ID:* ${workflow.id} | *Notification:* ${workflow.toNotify ? '✅ ON' : '❌ OFF'} | *Status:* ${workflow.isActive ? '🟢 Enabled' : '🔴 Disabled'}`,
                    },
                ],
            });

            blocks.push({
                type: 'divider',
            });
        });
    }

    // UI-based Workflows Section
    if (sortedUIWorkflows.length > 0) {
        blocks.push({
            type: 'section',
            text: {
                type: TextObjectType.MRKDWN,
                text: '*Workflows Created via UI*',
            },
        });

        blocks.push({
            type: 'divider',
        });

        sortedUIWorkflows.forEach((workflow) => {
            // Workflow Command Section with Overflow Menu
            blocks.push({
                type: 'section',
                text: {
                    type: TextObjectType.MRKDWN,
                    text: `*Command:* ${workflow.command.slice(0, 40)}`,
                },
                accessory: {
                    type: BlockElementType.OVERFLOW_MENU,
                    actionId: `${WorkflowContextualBarEnum.OVERFLOW_ACTION_ID}_${workflow.id}`,
                    options: [
                        {
                            text: {
                                type: TextObjectType.PLAIN_TEXT,
                                text: '✏️ Edit',
                            },
                            value: `${WorkflowContextualBarEnum.EDIT_ACTION_VALUE}_${workflow.id}`,
                        },
                        {
                            text: {
                                type: TextObjectType.PLAIN_TEXT,
                                text: '🗑️ Delete',
                            },
                            value: `${WorkflowContextualBarEnum.DELETE_ACTION_VALUE}_${workflow.id}`,
                        },
                    ],
                },
            });

            // Workflow Details Context
            blocks.push({
                type: 'context',
                elements: [
                    {
                        type: TextObjectType.MRKDWN,
                        text: `*ID:* ${workflow.id} | *Notification:* ${workflow.toNotify ? '✅ ON' : '❌ OFF'} | *Status:* ${workflow.isActive ? '🟢 Enabled' : '🔴 Disabled'}`,
                    },
                ],
            });

            blocks.push({
                type: 'divider',
            });
        });
    }

    // No workflows found message
    if (sortedChatWorkflows.length === 0 && sortedUIWorkflows.length === 0) {
        blocks.push({
            type: 'section',
            text: {
                type: TextObjectType.PLAIN_TEXT,
                text: searchValue
                    ? 'No workflows found matching your search.'
                    : 'No workflows found. Create your first workflow to get started!',
            },
        });
    }

    return {
        id: WorkflowContextualBarEnum.VIEW_ID,
        type: UIKitSurfaceType.CONTEXTUAL_BAR,
        title: {
            type: TextObjectType.PLAIN_TEXT,
            text: 'Workflows List',
        },
        blocks,
    };
}
