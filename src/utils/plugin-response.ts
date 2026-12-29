export interface PluginResult {
	success?: boolean;
	message?: string;
	error?: string;
}

/**
 * EmDash wraps plugin route results in `{ data: ... }`, and its own failures in
 * `{ error: { code, message } }`. Only plugin errors are written for visitors,
 * so platform errors come back without a message.
 */
export async function readPluginResult(res: Response): Promise<PluginResult> {
	const body = (await res.json()) as { data?: PluginResult };
	return body.data ?? { success: false };
}
