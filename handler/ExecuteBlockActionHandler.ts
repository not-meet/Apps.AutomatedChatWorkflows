import {
    IHttp,
    IModify,
    IPersistence,
    IRead,
} from "@rocket.chat/apps-engine/definition/accessors";
import {
    UIKitBlockInteractionContext,
    IUIKitResponse,
} from "@rocket.chat/apps-engine/definition/uikit";
import { AiChatWorkflowsAutomationApp } from "../AiChatWorkflowsAutomationApp";
import { WorkflowContextualBarExecutor } from "./executeContextBar";
import { WorkflowContextualBarEnum } from "../modals/ListContextualBar";

export class ExecuteBlockActionHandler {
    constructor(
        private readonly app: AiChatWorkflowsAutomationApp,
        private readonly read: IRead,
        private readonly http: IHttp,
        private readonly modify: IModify,
        private readonly persistence: IPersistence
    ) { }

    public async run(
        context: UIKitBlockInteractionContext
    ): Promise<IUIKitResponse> {
        const data = context.getInteractionData();
        const { actionId } = data;

        // Handle workflow contextual bar actions (search, close)
        if (
            actionId === WorkflowContextualBarEnum.SEARCH_ACTION_ID ||
            actionId === WorkflowContextualBarEnum.CLOSE_ACTION_ID
        ) {
            console.log(`interaction data from the  ExecuteBlockActionHandler----------${JSON.stringify(data)}`)
            const executor = new WorkflowContextualBarExecutor(
                this.app,
                this.read,
                this.modify,
                this.persistence,
            );
            return await executor.handleActions(context);
        }

        // Add other block action handlers here as needed
        // For example:
        // if (actionId === 'some-other-action') {
        //     // handle it
        // }

        // Default response for unhandled actions
        return context.getInteractionResponder().successResponse();
    }
}
